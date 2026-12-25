---
type: property
interface: IGussetFeatureData
member: UseAngle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IGussetFeatureData.UseAngle

Gets or sets whether an angle is used for specifying the dimensions of the polygonal profile for this gusset feature.

## Signature

```csharp
System.Boolean UseAngle {get; set;}
```

## Return Value

True if an angle is used, false if not

## Remarks

IGussetFeatureData::ProfileType must be set to swGussetProfilePolygon.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
