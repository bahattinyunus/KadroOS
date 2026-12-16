# KadroOS Upstream — En Yakın Açık Kaynak Referans Depoları

Bu dizin, **KadroOS** mimarisine en yakın 5 açık kaynak kontrol düzlemi, HITL (Human-in-the-Loop) onay motoru ve çoklu ajan orkestrasyon projesini **Git Submodule** olarak doğrudan repo içine bağlar.

## Bağlı Açık Kaynak Depoları

| Dizin | Kaynak Repo | Sabitlenen Commit | Lisans | KadroOS İçindeki Rolü |
| :--- | :--- | :--- | :--- | :--- |
| `upstream/paperclip` | [`paperclipai/paperclip`](https://github.com/paperclipai/paperclip) | `76e93e6` | **MIT** | AI şirket kontrol düzlemi: organizasyon şeması, bütçe tavanları, hedef hizalaması ve BYOA *heartbeat* orkestrasyonu |
| `upstream/agentcontrolplane` | [`humanlayer/agentcontrolplane`](https://github.com/humanlayer/agentcontrolplane) | `eaa2a7e` | **Apache-2.0** | Dış döngü (*outer-loop*) ajanlar için asenkron İnsan Onay Kapısı (HITL) ve dağıtık zamanlayıcı desenleri |
| `upstream/suna` | [`kortix-ai/suna`](https://github.com/kortix-ai/suna) | `1793581` | **Elastic License 2.0** *(Sadece Referans)* | *CompanyOS* mimarisi: Git tabanlı ajan yetenekleri, hafıza ve izole çalışma ortamı incelemesi |
| `upstream/open-multi-agent` | [`open-multi-agent/open-multi-agent`](https://github.com/open-multi-agent/open-multi-agent) | `ed2ba9c` | **MIT** | Self-hosted TypeScript çoklu ajan çalışma zamanı, DAG görev yönlendirme ve yerel onay denetim panosu |
| `upstream/takt` | [`nrslib/takt`](https://github.com/nrslib/takt) | `5233a88` | **MIT** | Bildirimsel YAML dosyalarıyla çoklu ajan koordinasyon topolojisi ve insan müdahale noktaları |

> **Lisans Hijyeni Notu:** `paperclip`, `open-multi-agent`, `takt` (MIT) ve `agentcontrolplane` (Apache-2.0) permisif lisanslıdır; uygun bileşenleri ve desenleri KadroOS çekirdeğine uyarlanabilir. `kortix-ai/suna` ise **Elastic License 2.0** (source-available) altındadır; yalnızca mimari referans ve entegrasyon incelemesi amacıyla bağlıdır, kaynak kodu KadroOS MIT çekirdeğine kopyalanmaz.

## Kodları Yerel Diske Çekme

Depoyu ilk kez klonlarken tüm upstream repolarını sığ (hızlı) olarak indirmek için:

```bash
git clone --recursive --shallow-submodules https://github.com/bahattinyunus/KadroOS.git
```

Mevcut bir klon içinde tüm `upstream/` kodlarını indirmek veya güncellemek için:

```bash
# Linux / macOS
./scripts/sync_upstream.sh

# Windows PowerShell
.\scripts\sync_upstream.ps1
```

veya doğrudan Git ile:

```bash
git submodule update --init --depth 1
```
