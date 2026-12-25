---
type: property
interface: ISweptFlangeFeatureData
member: CylindricalOrConicalEdge
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features, geometry]
readonly: false
---

# ISweptFlangeFeatureData.CylindricalOrConicalEdge

Gets or sets the linear sketch entity to propagate to the flat pattern of this cylindrical or conical swept flange feature.

## Signature

```csharp
System.Object CylindricalOrConicalEdge {get; set;}
```

## Return Value

Linear sketch entity

## Remarks

This property is valid only:
- for cylindrical or conical swept flanges

- and -

- for sweep paths that are sketches,

- and -

- when not creating the swept flange on an existing sheet metal feature.

For more information, read the SOLIDWORKS Help > Sheet Metal > Using Sheet Metal Tools > Swept Flange > Creating a Conical Body with a Swept Flange topic.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
