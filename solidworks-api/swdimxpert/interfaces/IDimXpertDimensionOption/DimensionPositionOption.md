---
type: property
interface: IDimXpertDimensionOption
member: DimensionPositionOption
returns: System.Int32
docset: swdimxpert
deprecated: true
since_version: 2011 SP0
categories: [dimensions]
readonly: false
---

# IDimXpertDimensionOption.DimensionPositionOption

Obsolete. Superseded by IDimXpertDimensionOption::DimensionPositionOption2.

## Signature

```csharp
System.Int32 DimensionPositionOption {get; set;}
```

## Return Value

0, 1, or 2 (see Remarks)

## Remarks

This property sets or returns:
- 0 to use a normal axis to dimension the location of a face with respect to its locating feature.
- 1 to use the horizontal axis to dimension the location of a face with respect to its locating feature.
- 2 to use the vertical axis to dimension the location of a face with respect to its locating feature.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IDimXpertPart.InsertLocationDimension`
- `IDimXpertPart.InsertBasicDimension`
