---
type: method
interface: IModelDocExtension
member: IGetSheetMetalObjectsByPersistReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetSheetMetalObjectsByPersistReference

Gets the object, or objects, in a folded sheet metal part that correspond to the byte array of persistent reference IDs of an entity in a flattened sheet metal part.

## Signature

```csharp
System.Object IGetSheetMetalObjectsByPersistReference(System.Int32 Count, ref System.Byte PersistId, out System.Int32 ErrorCode)
```

## Parameters

- `Count` (System.Int32): Number of persistent reference IDs
- `PersistId` (System.Byte): Persistent reference IDs returned by IModelDocExtension::GetFlattenSheetMetalPersistReference or IModelDocExtension::IGetFlattenSheetMetalPersistReference
- `ErrorCode` (System.Int32): Error as defined by swPersistReferencedObjectStates_e

## Return Value

- in-process, unmanaged C++: Pointer to an array of objects in a folded sheet metal part that correspond to the byte array of persistent reference IDs of an entity in a flattened sheet metal part

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

See Persistent Reference IDs for more information.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IModelDocExtension.GetSheetMetalObjectsByPersistReference`
- `IModelDocExtension.GetObjectByPersistReference3`
- `IModelDocExtension.GetPersistReference3`
- `IModelDocExtension.GetPersistReferenceCount3`
- `IModelDocExtension.IGetObjectByPersistReference3`
- `IModelDocExtension.IGetPersistReference3`
