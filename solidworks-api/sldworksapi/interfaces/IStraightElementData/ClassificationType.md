---
type: property
interface: IStraightElementData
member: ClassificationType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IStraightElementData.ClassificationType

Gets or sets the classification type of this straight hole element.

## Signature

```csharp
System.Int32 ClassificationType {get; set;}
```

## Return Value

Classification type as defined in swStraightHoleClassificationType_e

## Remarks

This property is valid only if IAdvancedHoleElementData::FastenerType is set to swWzdHoleStandardFastenerTypes_e.swStandard*DowelHoles.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
