---
type: method
interface: IDrawingDoc
member: AddHoleCallout2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.AddHoleCallout2

Adds a hole callout at the specified position to the hole whose edge is selected.

## Signature

```csharp
System.Object AddHoleCallout2(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X position of hole callout in meters
- `Y` (System.Double): Y position of hole callout in meters
- `Z` (System.Double): Z position of hole callout in meters

## Return Value

Display dimension representing the hole callout

## Remarks

When you call this method, the user must click OK in the dialog that shows the system-generated hole callout.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Example on the help page of IDrawingDoc.AddHoleCallout2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IDrawingDoc~AddHoleCallout2.html)

## See Also

- `IDrawingDoc.IAddHoleCallout2`
- `IDisplayDimension.IsHoleCallout`
- `IDisplayDimension.GetHoleCalloutVariables`
