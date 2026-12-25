---
type: method
interface: IView
member: IGetBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, ui]
---

# IView.IGetBodies

Gets the bodies of a multibody part in the drawing view.

## Signature

```csharp
Body2 IGetBodies(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of bodies of a multibody part in the drawing view

## Return Value

- in-process, unmanaged C++: Pointer to an array of bodies
- VBA, VB.NET, C#, and C++/CLI: Not supported

- See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IView::GetBodiesCount to get the value of Count.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IView.ISetBodies`
- `IView.Bodies`
