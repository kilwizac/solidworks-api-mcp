---
type: method
interface: IModeler
member: ICreateEllipse
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2012 SP1
categories: [documents]
---

# IModeler.ICreateEllipse

Creates a temporary elliptical curve.

## Signature

```csharp
Curve ICreateEllipse(ref System.Double Center, System.Double MajorRadius, System.Double MinorRadius, ref System.Double MajorAxis, ref System.Double MinorAxis)
```

## Parameters

- `Center` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of 3 doubles describing the location of the center of the ellipse

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `MajorRadius` (System.Double): Major radius of ellipse
- `MinorRadius` (System.Double): Minor radius of ellipse
- `MajorAxis` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of 3 doubles describing the major axis of the ellipse

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `MinorAxis` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of 3 doubles describing the minor axis of the ellipse
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Return Value

Curve

## Availability

SOLIDWORKS 2012 SP01, Revision Number 20.1

## See Also

- `IModeler.CreateEllipse`
- `IModeler.CreateArc`
- `IModeler.ICreateArc`
- `IModeler.CreateLine`
- `IModeler.ICreateLine`
- `IModeler.CreateExtrudedBody`
