---
type: property
interface: IView
member: ReferencedConfigurationID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings, ui]
readonly: true
---

# IView.ReferencedConfigurationID

Gets the persistent reference ID of the configuration referenced in this drawing view.

## Signature

```csharp
System.Int32 ReferencedConfigurationID {get;}
```

## Return Value

Referenced configuration's persistent reference ID

## Remarks

See Persistent Reference IDs for more information.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Configurations Referenced in View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Configurations_Referenced_in_View_Example_CSharp.htm)
- [Get Configurations Referenced in View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Configurations_Referenced_in_View_Example_VBNET.htm)
- [Get Configurations Referenced in View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Configurations_Referenced_in_View_Example_VB.htm)

## See Also

- `IView.GetReferencedModelName`
- `IView.ReferencedConfiguration`
- `IView.ReferencedDocument`
- `IModelDocExtension.GetObjectByPersistReference3`
- `IModelDocExtension.GetPersistReference3`
