---
type: method
interface: IView
member: ISetBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, ui]
---

# IView.ISetBodies

Sets the bodies of a multibody part to include in the view.

## Signature

```csharp
void ISetBodies(System.Int32 Count, ref Body2 BodyArray)
```

## Parameters

- `Count` (System.Int32): Number of bodies in a multibody part
- `BodyArray` (Body2):

  - in-process, unmanaged C++: Pointer to an array of bodies
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  - See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IView.IGetBodies`
- `IView.Bodies`
