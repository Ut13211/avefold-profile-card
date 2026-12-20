let details = [
    {
        profile: 'https://plus.unsplash.com/premium_vector-1720824711826-bdfbcc05cfe9?q=80&w=834&auto=format&fit=crop&ixlib=rb-4.1.0',
        name: 'utkarsh pathak',
        role: 'Fullstack Developer',
        skills: 'JS, React, Node.js, MongoDB, SQL, Redis, Postman',
        isFollow: true
    },
]

const main = document.querySelector('main');
function render() {
    let renderData = details.map((elem, indx) => {
        return `<div class="card" id="${indx}">
            <div class="img">
                <img src="${elem.profile}" alt="Profile">
            </div>

            <div class="details">
                <div class="detail-item">
                    <h4>Name:-</h4>
                    <span>${elem.name}</span>
                </div>

                <div class="detail-item">
                    <h4>Professional Role:-</h4>
                    <span>${elem.role}</span>
                </div>

                <div class="detail-item">
                    <h4>Skills:-</h4>
                    <span>${elem.skills}</span>
                </div>
            </div>

            <div class="follow">
                <div class="isFollow" id="${indx}">
                    ${elem.isFollow ? "Follow" : "Unfollow"}
                </div>
            </div>
        </div>`;
    });

    main.innerHTML = renderData.join('');

    const isFollow = document.querySelectorAll('.isFollow');

    isFollow.forEach((elem) => {
        elem.addEventListener("click", (event) => {

            const index = Number(event.target.id);

            details[index].isFollow = !details[index].isFollow;

            render();
        });
    });
}

render();