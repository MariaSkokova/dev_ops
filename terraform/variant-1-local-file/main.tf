terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.4"
    }
  }
}

resource "local_file" "student_file" {
  filename = "${path.module}/hello_terraform.txt"
  content  = "Цей файл створив Terraform, а не я руками!"
}
