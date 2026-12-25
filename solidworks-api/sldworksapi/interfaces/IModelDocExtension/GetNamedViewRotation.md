---
type: method
interface: IModelDocExtension
member: GetNamedViewRotation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.GetNamedViewRotation

Gets the specified named view orientation matrix with respect to the Front view.

## Signature

```csharp
System.Object GetNamedViewRotation(System.String Name)
```

## Parameters

- `Name` (System.String): Name of the named view

## Return Value

Array of 9 doubles describing the view rotation with respect to the Front view

## Remarks

The end-user may have redefined the Front view to be something other than the X-Y plane.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IModelDocExtension.IGetNamedViewRotation`
- `IModelDoc2.GetStandardViewRotation`
- `IModelDoc2.IGetStandardViewRotation`
- `IModelDoc2.DeleteNamedView`
- `IModelDoc2.NameView`
- `IModelDoc2.ShowNamedView2`
