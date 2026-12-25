---
type: property
interface: ICornerReliefFeatureData
member: CornerType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: true
---

# ICornerReliefFeatureData.CornerType

Gets the bend type of this corner relief feature.

## Signature

```csharp
System.Int32 CornerType {get;}
```

## Return Value

Corner relief bend type as defined by swCornerReliefBendType_e

## Remarks

This property cannot be changed after it is set by ICornerReliefFeatureData::Intialize.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
