---
type: method
interface: IModelDocExtension
member: GetSheetMetalObjectsByPersistReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, ui]
---

# IModelDocExtension.GetSheetMetalObjectsByPersistReference

Gets the objects in a folded sheet metal part that correspond to the byte array of persistent reference IDs of an entity in a flattened sheet metal part.

## Signature

```csharp
System.Object GetSheetMetalObjectsByPersistReference(System.Object PersistId, out System.Int32 ErrorCode)
```

## Parameters

- `PersistId` (System.Object): Persistent reference IDs returned by IModelDocExtension::GetFlattenSheetMetalPersistReference or IModelDocExtension::IGetFlattenSheetMetalPersistReference
- `ErrorCode` (System.Int32): Error as defined by swPersistReferencedObjectStates_e

## Return Value

Objects in a folded sheet metal part that correspond to the byte array of persistent reference IDs of an entity in a flattened sheet metal part

## Remarks

See Persistent Reference IDs for more information.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Set and Get Sheet Metal Part's Persistent Reference IDs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_and_Get_Sheet_Metal_Part's_Persistent_Reference_IDs_Example_CSharp.htm)
- [Set and Get Sheet Metal Part's Persistent Reference IDS (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_and_Get_Sheet_Metal_Part's_Persistent_Reference_IDs_Example_VBNET.htm)
- [Set and Get Sheet Metal Part's Persistent Reference IDs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_and_Get_Sheet_Metal_Part's_Persistent_Reference_IDs_Example_VB.htm)

## See Also

- `IModelDocExtension.IGetSheetMetalObjectsByPersistReference`
- `IModelDocExtension.GetObjectByPersistReference3`
- `IModelDocExtension.GetPersistReference3`
- `IModelDocExtension.GetPersistReferenceCount3`
- `IModelDocExtension.IGetObjectByPersistReference3`
- `IModelDocExtension.IGetPersistReference3`
