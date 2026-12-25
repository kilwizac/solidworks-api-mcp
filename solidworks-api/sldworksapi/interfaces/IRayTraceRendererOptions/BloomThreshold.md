---
type: property
interface: IRayTraceRendererOptions
member: BloomThreshold
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.BloomThreshold

Gets or sets the level of brightness or emissiveness to which bloom effect is applied.

## Signature

```csharp
System.Int32 BloomThreshold {get; set;}
```

## Return Value

Brightness or emissiveness to which bloom effect is applied

## Remarks

Bloom effect is visible in the final rendering only, not in the preview. See the SOLIDWORKS Help for details about bloom effect.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.BloomEnabled`
- `IRayTraceRendererOptions.BloomRadius`
