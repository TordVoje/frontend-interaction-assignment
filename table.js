$(document).ready(function () {
    
    const tableData = [
        { name: "Ole", age: 62, job: "Car Salesman", icon: "bi bi-car-front" },
        { name: "Karoline", age: 30, job: "Brand Manager", icon: "bi bi-bag-heart" }, 
        { name: "Victor", age: 4, job: "In Kindergarten", icon: "bi bi-dribbble" }, 
        { name: "Andreas", age: 37, job: "Financial Advisor", icon: "bi bi-bank" }, 
        { name: "Tord", age: 22, job: "Student", icon: "bi bi-book" } 
    ];

   
    const tableBody = $("#personalTable tbody");

   
    tableData.forEach((person, index) => {
        const row = `
            <tr class="table-row">
                <td>${person.name}</td>
                <td>${person.age}</td>
                <td>${person.job}</td>
                <td><i class="${person.icon} icon-clickable"></i></td>
            </tr>
        `;
        tableBody.append(row);
    });

    
    $("#personalTable tbody tr:odd").addClass("odd-row");

    
    $(document).on("mouseenter", ".odd-row", function () {
        $(this).css({ "background-color": "red", "color": "white" });
    });

    $(document).on("mouseleave", ".odd-row", function () {
        $(this).css({ "background-color": "transparent", "color": "black" });
    });

   
    $(document).on("click", ".icon-clickable", function () {
        const iconClass = $(this).attr("class").split(" ")[1]; 
        const iconName = iconClass.replace("bi-", ""); 
        const bootstrapIconsURL = `https://icons.getbootstrap.com/icons/${iconName}`;
        window.open(bootstrapIconsURL, "_blank");
    });
});
