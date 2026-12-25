---
type: property
interface: ITessellation
member: ImprovedQuality
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents]
readonly: false
---

# ITessellation.ImprovedQuality

Gets or sets whether to return higher-quality data.

## Signature

```csharp
System.Boolean ImprovedQuality {get; set;}
```

## Return Value

True to return higher-quality tessellation analysis data; false to return tessellation rendering data

## Remarks

If this property is not set, tessellation rendering data is returned by default.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Tessellate a Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_CSharp.htm)
- [Tessellate a Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VBNET.htm)
- [Tessellate a Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_VB.htm)
