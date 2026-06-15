// // const enum ProductCategory {
// //     Electronics = "Electronics",
// //     Clothing = "Clothing",
// //     Food = "Food"
// // }


// // interface Product {
// //     id: number
// //     name: string
// //     price: number
// //     category: ProductCategory

// // }

// // class ProductManager {

// //     products:Product[] = []

// //     addProduct(product: Product) {

// //         this.products.push(product)

// //     }


// //  getProduct(info: number |string ): Product | undefined {
// //     // Standard for-of loop ka istemal karein
// //     for (let product of this.products){
// //         // Agar product ki ID ya naam 'info' se match kar jaye
// //         if (product.id === info || product.name === info) {
// //             return product; 
// //         }
// // }

// // }

// // }

// // let supermanager = new ProductManager()

// // let product = {
// //     id: 3,
// //     name: "icon",
// //     price: 2000,
// //     category: ProductCategory.Electronics

// // }

// // supermanager.addProduct(product)

// // console.log( supermanager.getProduct(3))

// const enum UserRole {
//     Admin = "Adim",
//     User = "user",
//     Guest = "guest"
// }

// interface User {

//     id: number
//     name: string
//     email: string
//     role: UserRole

// }

// class UserManager {

//     private users: User[] = []


//     addUser(user: User) {

//         this.users.push(user)

//     }

//     getUsers(): User[] {

//         return this.users

//     }

//     getUserById(id: number) {

//         return this.users.find(p => p.id === id)


//     }

//     getUsersByRole(role:UserRole){

//         let ROLEarr = this.users.filter((user)=> {


//         return   user.role === role

//         })

// return ROLEarr
//     }

//     updateUser(id: number, data: Partial<User>) {

//         let product = this.users.find(p => p.id === id)

//         if (product) {
//             Object.assign(product, data)
//             return product
//         }

//         return undefined

//     }

//     deleteProduct(id: number): boolean | undefined {
//         let index = this.users.findIndex(P => P.id === id)

//         if (index !== -1) {

//             this.users.splice(index, 1)

//             return true

//         }

//         return undefined

//     }

// }

// let manager = new UserManager()

// let user = {

//     id: 5,
//     name: "zain",
//     email: "yaho.com",
//     role: UserRole.User

// }


// manager.addUser(user)

// let user2 = {

//     id: 2,
//     name: "ali",
//     email: "yah.com",
//     role: UserRole.Admin

// }



// manager.addUser(user2)

// let user3 = {

//     id: 2,
//     name: "ahmed",
//     email: "yah.com",
//     role: UserRole.Guest

// }

// manager.addUser(user3)

// manager.updateUser(2 , {id:2,name:"als", email:"yah.com",role: UserRole.Admin})

// console.log(manager.getUsersByRole(UserRole.Guest))
// console.log(manager.getUsersByRole(UserRole.User))

// console.log(manager.getUsers())


// interface Employee {
//   id: number
//   name: string
//   salary: number
//   department: string
// }

// class EmployeManipulations {

// EmployeeUpdate(empolye:Partial<Employee>){
//  console.log(empolye) 
// }

// EmployeeCard(card:Pick<Employee, "id"|"name" >){
//     console.log(card)

// }

// EmployeeWithoutSalary(emoplye:Omit<Employee, "salary">){

//     console.log(emoplye)

// }


// }

// let manager = new EmployeManipulations()

// let user = {
// id : 1,
// name : "zain",
// department: "conputer user",
// salary: 1000
// }

// let user1 = {
// id : 3,
// name : "zain",
// }

// let us = {
//  id : 1,
// name : "zain",
// department: "conputer user",   
// }

// manager.EmployeeUpdate(user)
// manager.EmployeeCard(user1)
// manager.EmployeeWithoutSalary(us)



// interface Product {
// id:number
// name:string
// price:number
// stock:number
// supplierEmail:string
// category:string
// }



// type productUpdate = Partial<Product>


// type ProductCard = Pick<Product, "id" | "name" | "category">

// type PublicProduct = Omit<Product, "supplierEmail">

// class ProductManager {

//     productUpdate (productdata: productUpdate) {

//         console.log(productdata)


//     }
//     ProductCard(limitedData: ProductCard) {
//         console.log(limitedData)
//     }
//     showPublicProfile(profileData: PublicProduct) {
//         console.log(profileData)
//     }

// }


// let manager = new ProductManager()

// let product = {

//     id: 2,
//     name: "ali",
//     price: 1000,
//     stock: 10,
//     supplierEmail: "yajp.com",
//     category: "icon"

// }

// manager.productUpdate(product)
// manager.showPublicProfile({ 
//    id: 2,
//     name: "ali",
//     price: 1000,
//     stock:10,
//     category: "icon"


// })

// manager.ProductCard({

//     id: 2,
//     name: "ali",
//     category: "iron"

// })


// type SearchValue = number | string

// function searchUser(value: SearchValue): string | number {
//     return value
// }

// console.log(searchUser("ali"))
// console.log(5)

// type person = {

//     name: string
//     age: number

// }

// type empolye = {
//     salary: number
//     department: string
// }

// type stiff = person & empolye

// let user: stiff = {

//     name: "ali",
//     age: 4,
//     salary: 10000,
//     department: "AI agent"

// }

// console.log()

function printValue(value: string | number) {

    if (typeof value === "string") {
        value.toUpperCase()
        console.log(value)
    } else if (typeof value === "number") {
        value * 2
        console.log(value)
    }

}

printValue("ali")

interface student {
    name:string
course:string
}

interface teacher {
    name: string
    subject: string

}

function showInfo(user:teacher | student){
    if("course" in user){
        console.log(user)
    } if("subject" in user){
        console.log(user)
    }
}

let user ={

name:"zain",
subject:"english"

}
showInfo(user)