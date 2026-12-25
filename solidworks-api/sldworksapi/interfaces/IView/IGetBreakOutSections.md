---
type: method
interface: IView
member: IGetBreakOutSections
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings, ui]
---

# IView.IGetBreakOutSections

Gets all of the broken-out sections in this view.

## Signature

```csharp
Feature IGetBreakOutSections(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of broken-out sections in this view

## Return Value

- In-process, unmanaged C++: Pointer to an array of broken-out section features
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IView::GetBreakOutSectionCount to get the value for Count.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IView.GetBreakOutSections`
