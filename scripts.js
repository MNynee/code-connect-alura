const btnUpload = document.getElementById('btn-upload');
const inputUpload = document.getElementById('img-upload');

btnUpload.addEventListener('click', () => {
    inputUpload.click();
})

function readFileContent(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            resolve({ url: reader.result, nome: file.name })
        }

        reader.onerror = () => {
            reject(`Erro na leitura do arquivo ${file.name}`)
        }

        reader.readAsDataURL(file);
    })
}

const mainImg = document.querySelector('.main-img');
const imgName = document.querySelector('.container_nome_img p');
const removeImg = document.getElementById('remove-img');

inputUpload.addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (file) {
        try {
            const fileContent = await readFileContent(file);
            mainImg.src = fileContent.url;
            imgName.textContent = fileContent.nome;
        } catch (error) {
            console.error('Erro na leitura do arquivo.');
        }
    }
})

removeImg.addEventListener('click', () => {
    mainImg.src = './img/imagem1.png';
    imgName.textContent = 'image_projeto.png';
    inputUpload.value = '';
})

const inputTags = document.getElementById('tags-projeto');
const tagList = document.querySelector('.form_tags');

tagList.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove_tag')) {
        const removedTag = event.target.parentElement;
        tagList.removeChild(removedTag);
    }
})

const availableTags = ['Front-end', 'Back-end', 'Full-stack', 'React', 'Node.js', 'JavaScript', 'Python', 'Django', 'Flask', 'Ruby on Rails', 'Java', 'Spring Boot', 'C#', '.NET', 'PHP', 'Laravel', 'Vue.js', 'Angular', 'TypeScript', 'HTML', 'CSS'];

async function checkAvailableTags(tagName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(availableTags.includes(tagName));
        }, 500);
    })
}

inputTags.addEventListener('keypress', async (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        const tagName = inputTags.value.trim();
        if (tagName !== '') {
            try {
                const availableTag = await checkAvailableTags(tagName);
                if (availableTag) {
                    const newTag = document.createElement('li');
                    newTag.innerHTML = `<p>${tagName}</p> <img src="./img/close-black.svg" alt="" class="remove_tag">`;
                    tagList.appendChild(newTag);
                    inputTags.value = '';
                } else {
                    alert('Tag inválida ou não disponível.');
                    inputTags.value = '';
                }
            } catch (error) {
                console.error('Erro ao verificar a tag.');
            }
        }
    }
})

const btnSend = document.getElementById('btn-enviar');

async function publishProject(projectName, projectDescription, projectTags) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const worked = Math.random() > 0.5;

            if (worked) {
                resolve('Projeto publicado com sucesso!');
            } else {
                reject('Erro ao publicar o projeto. Tente novamente mais tarde.');
            }
        }, 2000);
    })
}

btnSend.addEventListener('click', async (event) => {
    event.preventDefault();

    const projectName = document.getElementById('nome-projeto').value.trim();
    const projectDescription = document.getElementById('descricao-projeto').value.trim();
    const projectTags = Array.from(tagList.querySelectorAll('p')).map(tag => tag.textContent);

    if (projectName === '') {
        alert('É necessário dar um nome ao projeto.');
        return;
    } else if (projectDescription === '') {
        alert('É necessária uma descrição para o projeto.');
        return;
    } else if (tagList.innerHTML === '') {
        alert('O seu projeto deve possuir ao menos uma tag.');
        return;
    }

    try {
        const message = await publishProject(projectName, projectDescription, projectTags);
        console.log(message);
        alert(message);
    } catch (error) {
        console.error(error);
        alert(error);
    }
})

const btnReset = document.getElementById('btn-reset');

btnReset.addEventListener('click', (event) => {
    event.preventDefault();

    const formulario = document.querySelector('.form_container');
    formulario.reset();

    mainImg.src = './img/imagem1.png';
    imgName.textContent = 'image_projeto.png';
    inputUpload.value = '';

    tagList.innerHTML = '';
})