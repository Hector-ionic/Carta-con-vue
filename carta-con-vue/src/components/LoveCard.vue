<template>
  <div class="text-center">
    <!-- Tarjeta cerrada -->
    <div v-if="!opened" class="card mx-auto shadow" style="width: 22rem;">
      <img src="@/assets/corazon.png" class="card-img-top" alt="Imagen romántica">
      <div class="card-body">
        <h5 class="card-title">Para ti 💌</h5>
        <p class="card-text">Haz clic para abrir tu sorpresa</p>
        <button class="btn btn-primary" @click="openCard">Abrir tarjeta</button>
      </div>
    </div>

    <!-- Tarjeta abierta -->
    <div v-else class="card mx-auto fade-in shadow" style="width: 22rem;">
      <div class="card-body bg-light">
        <h5 class="card-title text-danger">Te amo ❤️</h5>
        <p class="card-text">
          Cada línea de código que escribo lleva un pedacito de mi corazón.  
          Gracias por inspirarme cada día.
        </p>
        <button class="btn btn-outline-secondary" @click="resetCard">Volver a leer</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoveCard',
  data() {
    return {
      opened: false
    }
  },
  methods: {
    openCard() {
      this.opened = true
    },
    resetCard() {
      this.opened = false
    }
  }
}
</script>

<style scoped>
.fade-in {
  animation: fadeIn 0.8s ease-in-out;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>