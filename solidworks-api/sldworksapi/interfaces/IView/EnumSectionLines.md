---
type: method
interface: IView
member: EnumSectionLines
returns: EnumDrSections
docset: sldworksapi
deprecated: true
since_version: 2000 SP0
categories: [drawings, ui]
---

# IView.EnumSectionLines

Obsolete. Superseded by IView::EnumSectionLines2.

## Signature

```csharp
EnumDrSections EnumSectionLines()
```

## Return Value

Section lines enumeration

## Remarks

This method returns the section lines regardless of whether the view is visible. If the view is hidden, then the section lines are still returned.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IView.GetSectionLineCount2`
- `IView.GetSectionLines`
- `IView.GetSectionLineStrings`
