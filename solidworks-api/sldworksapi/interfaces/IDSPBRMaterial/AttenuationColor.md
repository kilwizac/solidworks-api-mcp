---
type: property
interface: IDSPBRMaterial
member: AttenuationColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.AttenuationColor

Gets or sets the attenuation color of this material.

## Signature

```csharp
System.Int32 AttenuationColor {get; set;}
```

## Return Value

Attenuation color

## Remarks

This property returns a COLORREF that is represented as a decimal. The DSPBR tab in the user interface shows colors in RGB format. You can find online converters to convert RGB to hexadecimal or decimal.

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Attenuation color" in the pop up. Click Next result repeatedly.

- Search for "attenuation color" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
