---
type: property
interface: ILocalCircularPatternFeatureData
member: Symmetric
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: false
---

# ILocalCircularPatternFeatureData.Symmetric

Gets or sets whether Direction 2 properties are symmetric with those of Direction 1 of this bidirectional circular component pattern feature.

## Signature

```csharp
System.Boolean Symmetric {get; set;}
```

## Return Value

True if Direction 2 properties mirror Direction 1 properties, false if not

## Remarks

This property is only available when ILocalCircularPatternFeatureData::Direction2 is true.

If this property is set to false, then you must specify:
- ILocalCircularPatternFeatureData::EqualSpacing2
- ILocalCircularPatternFeatureData::TotalInstances2

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
