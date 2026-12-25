---
type: method
interface: ICornerReliefFeatureData
member: SetBodyScope
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, geometry]
---

# ICornerReliefFeatureData.SetBodyScope

Sets the sheet metal body to which this corner relief feature is applied.

## Signature

```csharp
System.Int32 SetBodyScope(System.Object SheetBody)
```

## Parameters

- `SheetBody` (System.Object): IBody2 sheet metal body

## Return Value

Error code as defined by swCornerReliefError_e

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerReliefFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerReliefFeatureData.html)
