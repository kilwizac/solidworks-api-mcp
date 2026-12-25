---
type: method
interface: IModelDoc2
member: LockLightToModel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.LockLightToModel

Locks or unlocks the specified light.

## Signature

```csharp
System.Boolean LockLightToModel(System.Int32 LightId, System.Boolean Fix)
```

## Parameters

- `LightId` (System.Int32): Light ID
- `Fix` (System.Boolean): True if the light is locked, false if not

## Return Value

True if change is successful, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Spotlight and Get Light Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_CSharp.htm)
- [Add Spotlight and Get Light Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_VBNET.htm)
- [Add Spotlight and Get Light Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_VB.htm)

## See Also

- `IModelDoc2.IsLightLockedToModel`
- `IModelDoc2.GetLightSourceIdFromName`
