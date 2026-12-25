---
type: property
interface: IDSPBRMaterial
member: FlakeColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.FlakeColor

Gets or sets the flake color of this material.

## Signature

```csharp
System.Int32 FlakeColor {get; set;}
```

## Return Value

Flake color

## Remarks

This property returns a COLORREF that is represented as a decimal. The DSPBR tab in the user interface shows colors in RGB format. You can find online converters to convert RGB to hexadecimal or decimal.

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Flake color" in the pop up. Click Next result repeatedly.

- Search for "flake color in materials science" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
