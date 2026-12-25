---
type: method
interface: IModelDocExtension
member: IGetOLEObjects
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetOLEObjects

Get the OLE objects.

## Signature

```csharp
void IGetOLEObjects(System.Int32 Options, System.Int32 OleObjectCount, out SwOLEObject LpOleObjects)
```

## Parameters

- `Options` (System.Int32): Options as defined in swOleObjectOptions_e
- `OleObjectCount` (System.Int32): Number of OLE objects
- `LpOleObjects` (SwOLEObject):

  - in-process, unmanaged C++: Pointer to an array of the OLE objects

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IModelDocExtension::GetOLEObjectCount to determine the size of the output array.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IModelDocExtension.GetOLEObjects`
