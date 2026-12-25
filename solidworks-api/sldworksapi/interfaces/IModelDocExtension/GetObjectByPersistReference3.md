---
type: method
interface: IModelDocExtension
member: GetObjectByPersistReference3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP3
categories: [core, ui]
---

# IModelDocExtension.GetObjectByPersistReference3

Gets the object assigned to the specified persistent reference ID.

## Signature

```csharp
System.Object GetObjectByPersistReference3(System.Object PersistId, out System.Int32 ErrorCode)
```

## Parameters

- `PersistId` (System.Object): Object's persistent reference ID (see Remarks)
- `ErrorCode` (System.Int32): Success or error code as defined by swPersistReferencedObjectStates_e (see Remarks)

## Return Value

Object (see Remarks)

## Remarks

A persistent reference ID is related to a model. It is portable and can be saved within the model or in other places. Some persistent reference IDs are general to all models and can be instantiated from all models. Your application must handle persistent reference IDs and their relationships among models.

Before calling this method, call IModelDocExtension::GetPersistReference3 to get the object's persistent reference ID.

The swPersistReferencedObject_Suppressed and swPersistReferencedObject_Deleted enumerators only apply to references of topological entities.

IModelDocExtension::GetObjectByPersistReference3 was designed to return the base class of a feature to take advantage of the base feature class functionality. Objects returned by IModelDocExtension::GetObjectByPersistReference3 are often features, including IConfiguration, IRefPlane, and IRefAxis objects. You must first obtain a reference to a feature, and then use IFeature::GetSpecificFeature2 to get the original object.

See Persistent Reference IDs for more information.

## Availability

SOLIDWORKS 2007 SP3, Revision Number 15.3

## Examples

- [Get Object's Persistent Reference ID (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Object_s_Persistent_Reference_ID_Example_VB.htm)
- [Use Persistent Reference (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Persistent_Reference_Example_VB.htm)
- [Use Persistent Reference (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Persistent_Reference_Example_VBNET.htm)
- [Use Persistent Reference (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Persistent_Reference_Example_CSharp.htm)
- [Example on the help page of IModelDocExtension.GetObjectByPersistReference3](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDocExtension~GetObjectByPersistReference3.html)

## See Also

- `IModelDocExtension.IGetObjectByPersistReference3`
- `IModelDocExtension.GetPersistReference3`
- `IModelDocExtension.GetPersistReferenceCount3`
- `IModelDocExtension.IsSamePersistentID`
- `IView.ReferencedConfigurationID`
