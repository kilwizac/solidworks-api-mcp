---
type: property
interface: ICosmeticThreadFeatureData
member: ApplyThread
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [features]
readonly: false
---

# ICosmeticThreadFeatureData.ApplyThread

Gets or sets how to apply the cosmetic thread.

## Signature

```csharp
System.Int32 ApplyThread {get; set;}
```

## Return Value

How to apply the thread as defined in swCosmeticThreadType_e (see Remarks)

## Remarks

If the value is swApplyCosmeticThread_Blind, then call ICosmeticThreadFeatureData::BlindDepth to get or set the depth of the thread.

## Availability

SOLIDWORKS 2003 SP1 and later

## Examples

- [ICosmeticThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICosmeticThreadFeatureData.html)

## See Also

- `ICosmeticThreadFeatureData.BlindDepth`
