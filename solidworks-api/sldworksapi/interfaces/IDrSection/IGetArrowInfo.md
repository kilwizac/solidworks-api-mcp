---
type: method
interface: IDrSection
member: IGetArrowInfo
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.IGetArrowInfo

Gets the position of the arrows for this section line.

## Signature

```csharp
System.Double IGetArrowInfo()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 3 doubles (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The section line in a drawing view has arrows at each end of the line. This method returns an array that consists of 12 doubles, the (X, Y, Z) of the start and end point of one arrow followed by the (X, Y, Z) of the start and end point of the other arrow.

These values are the same as some of the information in the array returned by View::GetSectionLineInfo. The arrow information in that array also contains the arrow width, height and style. That information is not included in the array returned by this method, but you can get it from the document preference settings because these values are controlled only at the document level, not on an individual section line basis.

See:
- IModelDocExtension::GetUserPreferenceDouble with swDetailingSectionArrowHeight, swDetailingSectionArrowWidth, or swDetailingSectionArrowLength
- IModelDocExtension::GetUserPreferenceInteger with swDetailingArrowStyleForDimensions

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDrSection.GetArrowInfo`
