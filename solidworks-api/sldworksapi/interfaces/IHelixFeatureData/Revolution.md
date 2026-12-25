---
type: property
interface: IHelixFeatureData
member: Revolution
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IHelixFeatureData.Revolution

Gets or sets the number of revolutions for this helix feature.

## Signature

```csharp
System.Double Revolution {get; set;}
```

## Return Value

Number of revolutions (see Remarks)

## Remarks

If the helix is defined as swHelixDefinedBy_e.swHelixDefinedByHeightAndPitch, then you cannot change the number of revolutions in the helix.

You must specify a value greater than the previous region's revolution value and less than the next region's revolution value.

## Availability

SOLIDWORKS 2003 FCS, Revision Numbe 11.0
