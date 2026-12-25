---
type: method
interface: IModelDocExtension
member: IGetNamedViewRotation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetNamedViewRotation

Gets the specified named view orientation matrix with respect to the Front view.

## Signature

```csharp
System.Double IGetNamedViewRotation(System.String Name)
```

## Parameters

- `Name` (System.String): Name of the named view

## Remarks

Array of 9 doubles describing the view rotation with respect to the Front view

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IModelDocExtension.GetNamedViewRotation`
- `IModelDoc2.DeleteNamedView`
- `IModelDoc2.GetStandardViewRotation`
- `IModelDoc2.IGetStandardViewRotation`
- `IModelDoc2.NameView`
- `IModelDoc2.ShowNamedView2`
