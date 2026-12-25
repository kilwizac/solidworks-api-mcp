---
type: method
interface: IConfiguration
member: GetID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IConfiguration.GetID

Gets the configuration ID of this configuration.

## Signature

```csharp
System.Int32 GetID()
```

## Return Value

Configuration ID of this configuration

## Remarks

A configuration ID:
- is unique within the document.
- is persistent across SOLIDWORKS Design sessions and never changes, even if you change the name of the configuration.
- can be used to identify a specific configuration when multiple configurations exist in a model.
- cannot be assigned by users.
- is not the same as a persistent reference ID. You can get a configuration using its persistent reference ID, but you cannot get a configuration using this method.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get ID of Active Configuration or Current Drawing Sheet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_ID_of_Active_Configuration_or_Current_Drawing_Sheet_Example_VBNET.htm)
- [GEt ID of Active Configuration or Current Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_ID_of_Active_Configuration_or_Current_Drawing_Sheet_Example_VB.htm)
- [Get ID of Active Configuration or Current Drawing Sheet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_ID_of_Active_Configuration_or_Current_Drawing_Sheet_Example_CSharp.htm)
