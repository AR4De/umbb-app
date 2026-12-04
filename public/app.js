async function showNews(id, max) {
  let res = await fetch('/api/announcements')
  let data = await res.json()
  let html = ''

  for (let i = 0; i < data.length; i++) {
    if (i == max) {
      break
    }
    html += '<h3>' + data[i].title + '</h3>'
    html += '<p>' + data[i].content + '</p>'
    html += '<hr>'
  }

  document.getElementById(id).innerHTML = html
}

async function showDepartments() {
  let res = await fetch('/api/departments')
  let data = await res.json()
  let html = ''
  for (let i = 0; i < data.length; i++) {
    html += '<h3>' + data[i].name + '</h3>'
    html += '<p>' + data[i].description + '</p>'
  }
  document.getElementById('departments').innerHTML = html;
}


async function showAdmin() {
  let res = await fetch('/api/announcements')
  let data = await res.json()
  console.log(data.length + ' announcements')
  let html = ''

  for (let i = 0; i < data.length; i++) {
    let id = data[i].id
    html += '<h3>' + data[i].title + '</h3>'
    html += '<p>' + data[i].content + '</p>'
    html += '<button onclick="editNews(' + id + ')">Edit</button> '
    html += '<button onclick="deleteNews(' + id + ')">Delete</button>'
    html += '<hr>'
  }
  document.getElementById('list').innerHTML = html
}

async function send(method, url, data) {
  data.password = document.getElementById('password').value
  let res = await fetch(url, {
    method: method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (res.status == 401) {
    alert('Wrong password')
  }
  showAdmin()
}

function addNews() {
  let title = document.getElementById('title').value
  let content = document.getElementById('content').value
  send('POST', '/api/announcements', { title: title, content: content })
}

function editNews(id) {
  let title = prompt('New title')
  let content = prompt('New content')
  send('PUT', '/api/announcements/' + id, { title: title, content: content })
}

function deleteNews(id) {
  send('DELETE', '/api/announcements/' + id, {})
}
