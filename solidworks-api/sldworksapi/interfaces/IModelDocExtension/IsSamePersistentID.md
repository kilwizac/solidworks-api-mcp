---
type: method
interface: IModelDocExtension
member: IsSamePersistentID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, ui]
---

# IModelDocExtension.IsSamePersistentID

Gets whether the two specified objects have the same persistent reference IDs.

## Signature

```csharp
System.Int32 IsSamePersistentID(System.Object PersistentID1, System.Object PersistentID2)
```

## Parameters

- `PersistentID1` (System.Object): Object
- `PersistentID2` (System.Object): Object

## Return Value

Object equality as defined by swObjectEquality

## Remarks

Use this method when your application is passed two entities that your application did not select, and your application needs to know if they are the same entity.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Compare Selected Objects and Their Persistent Reference IDs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_Selected_Objects_and_Their_Persistent_Reference_IDs_Example_VBNET.htm)
- [Compare Selected Objects and Their Persistent Reference IDs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_Selected_Objects_and_Their_Persistent_Reference_IDs_Example_VB.htm)
- [Compare Selected Objects and Their Persistent Reference IDs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_Selected_Objects_and_Their_Persistent_Reference_IDs_Example_CSharp.htm)

## See Also

- `IModelDocExtension.GetObjectByPersistReference3`
- `IModelDocExtension.GetPersistReference3`
- `IModelDocExtension.GetPersistReferenceCount3`
- `IModelDocExtension.IGetPersistReference3`
- `IModelDocExtension.IGetObjectByPersistReference3`
- `ISldWorks.IsSame`
