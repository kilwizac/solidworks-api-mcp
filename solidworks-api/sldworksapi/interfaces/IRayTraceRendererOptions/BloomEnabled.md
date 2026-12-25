---
type: property
interface: IRayTraceRendererOptions
member: BloomEnabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.BloomEnabled

Gets or sets whether to enable bloom effect.

## Signature

```csharp
System.Boolean BloomEnabled {get; set;}
```

## Return Value

True if bloom effect is enabled, false if not

## Remarks

Bloom effect is visible in the final rendering only, not in the preview. See the SOLIDWORKS Help for details about bloom effect.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.BloomRadius`
- `IRayTraceRendererOptions.BloomThreshold`
