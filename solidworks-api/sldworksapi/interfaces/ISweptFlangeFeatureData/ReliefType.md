---
type: property
interface: ISweptFlangeFeatureData
member: ReliefType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.ReliefType

Gets or sets the bend relief type for this swept flange feature.

## Signature

```csharp
System.Int32 ReliefType {get; set;}
```

## Return Value

Bend relief type as defined by swSheetMetalReliefTypes_e

## Remarks

This property is valid:
- for regular swept flanges,

- and -

- for cylindrical or conical swept flanges only during creation.

The setter of this property is valid only if ISweptFlangeFeatureData::UseDefaultBendRelief is false.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
