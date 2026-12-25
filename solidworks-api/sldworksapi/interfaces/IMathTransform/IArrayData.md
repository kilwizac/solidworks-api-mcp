---
type: property
interface: IMathTransform
member: IArrayData
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
readonly: false
---

# IMathTransform.IArrayData

Gets and sets the array of 16 doubles for this transform.

## Signature

```csharp
System.Double IArrayData {get; set;}
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 16 doubles (see Remarks)
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

The first 9 elements define the 3x3 rotation matrix. The next 3 elements define the translation component. The next element defines the scaling component. The last 3 elements are unused.

The array data argument should be in a form that allows the direct calling of methods such as IComponent2::Transform2.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
