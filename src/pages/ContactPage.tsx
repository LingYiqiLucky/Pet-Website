import { assets } from "../config/assets";
import { Seo } from "../components/Seo";
import { siteConfig } from "../config/site";

// 联系方式只在 siteConfig 中维护；未提供真实值时显示可编辑字段名称。
const contactChannels = [
  {
    key: "email",
    label: "Email",
    fieldLabel: "Business email",
    value: siteConfig.businessEmail,
    icon: assets.contactChannelIcons.email,
  },
  {
    key: "phone",
    label: "Phone",
    fieldLabel: "Phone number",
    value: siteConfig.phone,
    icon: assets.contactChannelIcons.phone,
  },
  {
    key: "wechat",
    label: "WeChat",
    fieldLabel: "WeChat ID",
    value: siteConfig.wechat,
    icon: assets.contactChannelIcons.wechat,
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    fieldLabel: "WhatsApp number",
    value: siteConfig.whatsapp,
    icon: assets.contactChannelIcons.whatsapp,
  },
  {
    key: "address",
    label: "Address",
    fieldLabel: "Company address",
    value: siteConfig.companyAddress,
    icon: assets.contactChannelIcons.address,
  },
] as const;

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Explore the BOBOTale story, manufacturing approach and business contact channels."
      />

      {/* 三个咨询模块：故事、工厂和外部联系方式。 */}
      <section className="contact-story-hero" id="our-story">
        <img
          src={assets.contactBanner.src}
          width={assets.contactBanner.width}
          height={assets.contactBanner.height}
          alt={assets.contactBanner.alt}
        />
        <div className="container contact-story-copy">
          <div className="contact-heading-lockup">
            <img
              src={assets.contactSectionIcons.story}
              width="82"
              height="56"
              alt=""
              aria-hidden="true"
            />
            <h1>Our Story</h1>
          </div>
          <p>
            BOBOTale was born from a simple belief — that pets are not just companions, but family,
            and every little life has its own unique story.
          </p>
        </div>
      </section>

      <section className="section factory-section">
        <div className="container">
          <div className="factory-heading">
            <div>
              <div className="contact-heading-lockup">
                <img
                  src={assets.contactSectionIcons.factory}
                  width="92"
                  height="64"
                  alt=""
                  aria-hidden="true"
                />
                <h2>Our Factory</h2>
              </div>
              <p>
                We work with a trusted and experienced factory dedicated to high-quality pet
                products. From material selection to production and packaging, every step is
                carefully managed to ensure safety, durability and reliability.
              </p>
            </div>
            <img
              className="factory-paw"
              src={assets.contactDecorations.paw}
              width="160"
              height="160"
              alt=""
              aria-hidden="true"
            />
          </div>
          <div className="factory-grid">
            {assets.factoryImages.map((image) => (
              <img
                key={image.src}
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-info-section">
        <div className="container contact-info-grid">
          <div>
            <div className="contact-heading-lockup">
              <img
                src={assets.contactSectionIcons.contact}
                width="70"
                height="58"
                alt=""
                aria-hidden="true"
              />
              <h2>Contact Us</h2>
            </div>
            <dl className="contact-list">
              {contactChannels.map((channel) => (
                <div key={channel.key}>
                  <img src={channel.icon} alt="" aria-hidden="true" />
                  <dt>{channel.label}</dt>
                  <dd>{channel.value ?? channel.fieldLabel}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="contact-art">
            <img
              className="contact-stamp"
              src={assets.contactDecorations.stamp}
              width="237"
              height="111"
              alt=""
              aria-hidden="true"
            />
            <img
              className="contact-envelope"
              src={assets.contactDecorations.envelope}
              width="364"
              height="234"
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>
      </section>
    </>
  );
}
