$(document).ready(function () {
    // --- Configurações do YouTube ---
    const apiKey = "AIzaSyCOTMY_-xYRAaa19WoPNtBroRWvxa-yeV4";

    function fetchYouTubeVideos(query) {
        const searchQuery = query || 'vídeos interessantes';
        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(searchQuery)}&type=video&key=${apiKey}`;

        $.get(url, function (data) {
            let videoList = $(".video-list");
            videoList.empty();

            data.items.forEach(item => {
                let videoId = item.id.videoId;
                let iframe = $("<iframe>")
                    .attr("width", "100%")
                    .attr("height", "200")
                    .attr("src", `https://www.youtube.com/embed/${videoId}`)
                    .attr("frameborder", "0")
                    .attr("allowfullscreen", true);

                videoList.append(iframe);
            });
        }).fail(function() {
            console.error("Erro ao buscar vídeos. Verifique sua cota da API ou chave.");
        });
    }

    // --- Lógica do Ícone e Modal (Aguardando 30s) ---
    setTimeout(function () {
        const $youtubeIcon = $(".youtube-icon");
        const $targetElement = $(".cursor-pointer.navigation-item.icon.icon-inventory");

        // Insere o ícone se o alvo existir
        if ($targetElement.length) {
            $targetElement.after($youtubeIcon);
        }

        // Abrir modal
        $youtubeIcon.on('click', function () {
            $(".modal-overlay, .modal").show();
            fetchYouTubeVideos(''); 
        });

        // Fechar modal
        $(".modal-close").on('click', function () {
            $(".modal-overlay, .modal").hide();
        });

    }, 30000);

    // Buscar ao digitar
    $(".search-bar").on('input', function () {
        let query = $(this).val();
        fetchYouTubeVideos(query);
    });

    // --- Lógica de Arrastar (Draggable) Corrigida ---
    const modal = document.querySelector(".modal");
    const header = document.querySelector(".modal-header");

    if (header && modal) {
        let isDragging = false;
        let offsetX, offsetY;

        header.style.cursor = "move"; // Feedback visual para o usuário

        header.addEventListener("mousedown", (e) => {
            isDragging = true;
            // Calcula a distância entre o clique e a borda do modal
            const rect = modal.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
        });

        document.addEventListener("mousemove", (e) => {
            if (isDragging) {
                // Impede seleção de texto enquanto arrasta
                e.preventDefault(); 
                
                // Aplica a nova posição
                modal.style.position = 'fixed';
                modal.style.margin = '0'; // Remove margens automáticas que bugam o drag
                modal.style.left = `${e.clientX - offsetX}px`;
                modal.style.top = `${e.clientY - offsetY}px`;
            }
        });

        document.addEventListener("mouseup", () => {
            isDragging = false;
        });
    } else {
        console.warn("Elementos do modal não encontrados para a função 'drag'.");
    }
});