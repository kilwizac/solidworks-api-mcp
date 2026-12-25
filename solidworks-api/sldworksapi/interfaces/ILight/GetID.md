---
type: method
interface: ILight
member: GetID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ILight.GetID

Gets the light ID for this light feature.

## Signature

```csharp
System.Int32 GetID()
```

## Return Value

Light ID for this light feature

## Remarks

A light ID:
- is unique within the document.
- is persistent across SOLIDWORKS Design sessions and never changes, even if you change the name of the light.
- can be used to identify a specific light in a document.
- cannot be assigned by applications or users.
- is not the same as a persistent reference ID. You can get a light using its persistent reference ID, but you cannot get a light using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Redirect Spotlight (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Redirect_Spotlight_Example_VB.htm)
- [Add Spotlight and Get Light Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_CSharp.htm)
- [Add Spotlight and Get Light Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_VBNET.htm)
- [Add Spotlight and Get Light Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_VB.htm)
