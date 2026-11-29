const orderButton=document.querySelector(".o");

const checkBox=document.querySelectorAll(".box1");

orderButton.onclick=()=>{
    let selectedItems=[];
    let totalAmount=0;
    checkBox.forEach((checkbox)=>{
        if(checkbox.checked){
            const foodName=checkbox.dataset.name;
            const foodPrice = Number(checkbox.dataset.price);

            selectedItems.push(`${foodName} - ₹${foodPrice}`);

            totalAmount += foodPrice;
        }

    });

    if (selectedItems.length === 0) {
        alert("Please select at least one food item!");
        return;
    }

    const message =
        "Hello! I want to place an order:\n\n" +
        selectedItems.join("\n") +
        "\n\nTotal Amount: ₹" + totalAmount;

    const receiverNumber = "8356925595";

    const whatsappURL =
        "https://wa.me/" + receiverNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank"); 
    
};
       