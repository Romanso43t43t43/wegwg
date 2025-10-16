<script setup>

useHead({
    title: 'Contacts page',
    meta: [
        {name:'description', content: 'Contact title'}
    ]
})

const name = ref('')
const email = ref('')
const message = ref('')
const isSub = ref(false)
const resultMessage = ref('')

const submitForm = async () => {
    isSub.value = true
    resultMessage.value = ''

    const {error} = await useFetch('/api/contacts', {
        method: 'post',
        body: {
            name:name.value,
            email:email.value,
            message: message.value
        }
    })

    if(error.value)
        resultMessage.value = 'Error:' + error.value

        else {
            resultMessage.value = 'all success'
            name.value = ''
            email.value = ''
            message.value = ''
            isSub.value = false
        }
}
</script>
<template>

<h1>CONTACTS</h1>

<form @submit.prevent="submitForm">
    <input type="text" v-model="name" class="form-control" placeholder="enter name"> <br>
    <input type="email" v-model="email" class="form-control" placeholder="enter email" name="" id=""> <br>
    <textarea name="message" v-model="message" placeholder="enter message" class="form-control" id="message"></textarea>
    <button type="submit" class="btn btn-primary" :disabled="isSub">
        {{ isSub ? 'Отправляем....' : 'отправить' }}
    </button>

    
</form>
<p class="mt-3 alert alert-success" v-if="resultMessage">{{ resultMessage }}</p>
</template>
