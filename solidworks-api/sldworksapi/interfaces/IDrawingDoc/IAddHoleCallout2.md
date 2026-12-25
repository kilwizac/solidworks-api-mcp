---
type: method
interface: IDrawingDoc
member: IAddHoleCallout2
returns: DisplayDimension
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.IAddHoleCallout2

Adds a hole callout at the specified position to the hole whose edge is selected.

## Signature

```csharp
DisplayDimension IAddHoleCallout2(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X position of hole callout in meters
- `Y` (System.Double): Y position of hole callout in meters
- `Z` (System.Double): Z position of hole callout in meters

## Return Value

Pointer to DisplayDimension object representing the hole callout

## Remarks

When you call this method, the user must click OK in the dialog that shows the system-generated hole callout.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDisplayDimension.IsHoleCallout`
- `IDrawingDoc.AddHoleCallout2`
- `IDisplayDimension.GetHoleCalloutVariables`
