---
type: method
interface: IView
member: GetOrientationName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [drawings, ui]
---

# IView.GetOrientationName

Gets the predefined name of this view.

## Signature

```csharp
System.String GetOrientationName()
```

## Return Value

Predefined name of view or an empty string for unnamed views

## Remarks

This method returns the orientation (predefined) name of the view; e.g., *Front, *Top, *Isometric, or a user-defined view name defined in the model. This method returns an empty string ("") for section views, detail views, projected views, and unfolded views.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
