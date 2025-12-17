// pages/ganti-password.js - Ganti Password page
export function render(storage) {
    return `
        <div>
            <h1 class="text-3xl font-bold text-white mb-2">Ganti Password</h1>
            <p class="text-gray-400 mb-8">Ubah password akun Anda untuk keamanan maksimal</p>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- Form -->
                <div class="card p-8 rounded-xl">
                    <h2 class="text-xl font-bold text-white mb-6">
                        <i class="fas fa-lock mr-2 text-blue-400"></i>
                        Ubah Password
                    </h2>
                    <form id="ganti-password-form" class="space-y-5">
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Password Lama</label>
                            <div class="relative">
                                <i class="fas fa-key absolute left-4 top-3 text-gray-500"></i>
                                <input 
                                    type="password" 
                                    id="old-password" 
                                    class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" 
                                    placeholder="Masukkan password lama"
                                    required
                                >
                            </div>
                            <p class="text-xs text-gray-500 mt-1">Password saat ini harus diverifikasi terlebih dahulu</p>
                        </div>

                        <div class="border-t border-gray-700 pt-5">
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Password Baru</label>
                            <div class="relative">
                                <i class="fas fa-lock absolute left-4 top-3 text-gray-500"></i>
                                <input 
                                    type="password" 
                                    id="new-password" 
                                    class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" 
                                    placeholder="Masukkan password baru"
                                    required
                                    minlength="6"
                                >
                            </div>
                            <p class="text-xs text-gray-500 mt-1">Minimal 6 karakter</p>
                        </div>

                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Konfirmasi Password Baru</label>
                            <div class="relative">
                                <i class="fas fa-lock absolute left-4 top-3 text-gray-500"></i>
                                <input 
                                    type="password" 
                                    id="confirm-password" 
                                    class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" 
                                    placeholder="Ketik ulang password baru"
                                    required
                                    minlength="6"
                                >
                            </div>
                            <p class="text-xs text-gray-500 mt-1">Pastikan password sama dengan field di atas</p>
                        </div>

                        <button 
                            type="submit" 
                            class="w-full btn-primary text-white py-3 rounded-lg font-semibold mt-6 flex items-center justify-center"
                        >
                            <i class="fas fa-shield-alt mr-2"></i>
                            Ganti Password
                        </button>
                    </form>
                </div>

                <!-- Info Keamanan -->
                <div class="space-y-4">
                    <div class="card p-6 rounded-xl">
                        <h3 class="text-lg font-bold text-white mb-4">
                            <i class="fas fa-shield-alt mr-2 text-green-400"></i>
                            Tips Keamanan
                        </h3>
                        <ul class="space-y-3 text-sm text-gray-300">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-green-400 mr-3 mt-1 flex-shrink-0"></i>
                                <span>Gunakan password yang kuat dengan kombinasi huruf, angka, dan simbol</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-green-400 mr-3 mt-1 flex-shrink-0"></i>
                                <span>Jangan gunakan informasi pribadi yang mudah ditebak</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-green-400 mr-3 mt-1 flex-shrink-0"></i>
                                <span>Ganti password secara berkala untuk keamanan maksimal</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-green-400 mr-3 mt-1 flex-shrink-0"></i>
                                <span>Jangan bagikan password kepada siapa pun</span>
                            </li>
                        </ul>
                    </div>

                    <div class="card p-6 rounded-xl border-l-4" style="border-left-color: #3B82F6;">
                        <h3 class="text-lg font-bold text-white mb-3">
                            <i class="fas fa-info-circle mr-2 text-blue-400"></i>
                            Informasi Akun
                        </h3>
                        <div class="space-y-2 text-sm text-gray-300">
                            <p><span class="text-gray-400">Username:</span> <span class="font-mono text-white">admin</span></p>
                            <p><span class="text-gray-400">Status:</span> <span class="text-green-400">Aktif</span></p>
                            <p><span class="text-gray-400">Level:</span> <span class="font-semibold">Administrator</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

export function init(storage) {
    document.getElementById('ganti-password-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const oldPassword = document.getElementById('old-password').value;
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        if (newPassword !== confirmPassword) {
            alert('❌ Password baru dan konfirmasi tidak cocok');
            return;
        }

        if (newPassword.length < 6) {
            alert('❌ Password minimal 6 karakter');
            return;
        }

        if (storage.updatePassword(oldPassword, newPassword)) {
            alert('✓ Password berhasil diubah. Silakan login kembali.');
            document.getElementById('ganti-password-form').reset();
        } else {
            alert('❌ Password lama salah');
        }
    });
}
