---
type: property
interface: IAdvancedHoleElementData
member: Size
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IAdvancedHoleElementData.Size

Gets or sets the size of this Advanced Hole element.

## Signature

```csharp
System.String Size {get; set;}
```

## Return Value

Size specific to the type of hole element

## Remarks

The size must be appropriate for the IAdvancedHoleElementData::FastenerType.

Valid sizes are listed in the Element Specification section of the Advanced Hole PropertyManager. Select a type from the Type dropdown and inspect the Size dropdown for valid sizes.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAdvancedHoleElementData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedHoleElementData.html)
