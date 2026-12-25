---
type: property
interface: IDSPBRMaterial
member: Transparency
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: false
---

# IDSPBRMaterial.Transparency

Gets or sets the degree to which this material allows light to pass through for illuminating the appearance.

## Signature

```csharp
System.Double Transparency {get; set;}
```

## Return Value

0.0 (opaque) default <= Transparency <= 1.0 (translucent)

## Remarks

For more information about this property:
- Open https://dassaultsystemes-technology.github.io/EnterprisePBRShadingModel/spec-2025x.md.html in an internet browser, click CTRL-F and type "Transparency" in the pop up. Click Next result repeatedly.

- Search for "Transparency in materials science" on the web.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
