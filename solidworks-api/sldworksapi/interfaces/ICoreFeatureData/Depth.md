---
type: property
interface: ICoreFeatureData
member: Depth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ICoreFeatureData.Depth

Gets or sets the depth in the specified direction of this core feature.

## Signature

```csharp
System.Double Depth(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): Direction to extract core as defined in swCoreFeatureDirection_e

## Return Value

Depth

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Core Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_CSharp.htm)
- [Get Core Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VBNET.htm)
- [Get Core Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VB.htm)
