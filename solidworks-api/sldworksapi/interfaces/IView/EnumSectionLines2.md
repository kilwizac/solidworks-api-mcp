---
type: method
interface: IView
member: EnumSectionLines2
returns: EnumDrSections
docset: sldworksapi
deprecated: false
since_version: 2024 SP1
categories: [drawings, ui]
---

# IView.EnumSectionLines2

Gets the section lines enumeration in the view.

## Signature

```csharp
EnumDrSections EnumSectionLines2(System.Boolean IgnoreSuppressed)
```

## Parameters

- `IgnoreSuppressed` (System.Boolean): True to ignore suppressed section lines, false to include them

## Return Value

Section lines enumeration

## Remarks

This method returns section lines whether the view is visible or not. If the view is hidden, then the section lines are still returned.

## Availability

SOLIDWORKS 2024 SP01, Revision Number 32.1

## See Also

- `IView.GetSectionLineCount2`
- `IView.GetSectionLines`
- `IView.GetSectionLineStrings`
