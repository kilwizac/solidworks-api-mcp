---
type: method
interface: IAssemblyDoc
member: CompConfigProperties6
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.CompConfigProperties6

Sets the properties for the selected component in the specified configuration.

## Signature

```csharp
System.Boolean CompConfigProperties6(System.Int32 Suppression, System.Int32 Solving, System.Boolean Visibility, System.Boolean UseNamedRefConfig, System.String RefConfigName, System.Boolean ExcludeFromBOM, System.Boolean IsEnvelope, System.Int32 SaveAssemblyAsPartOption)
```

## Parameters

- `Suppression` (System.Int32): Suppression state of the selected component as defined in swComponentSuppressionState_e
- `Solving` (System.Int32): Solving state of the selected component as defined in swComponentSolvingOption_e
- `Visibility` (System.Boolean): True if you want to show the selected component in the graphics area, false if not
- `UseNamedRefConfig` (System.Boolean): Not used
- `RefConfigName` (System.String):

  - If a non-empty string is specified, then the referenced configuration of the selected component is changed to this named configuration
  - If an empty string is specified, then the default referenced configuration is used
- `ExcludeFromBOM` (System.Boolean): True to exclude the configuration from the BOM, false to not
- `IsEnvelope` (System.Boolean): True if the selected component is an envelope, false if not
- `SaveAssemblyAsPartOption` (System.Int32): Option for the selected component when saving this assembly as a part as defined in swASMSLDPRTCompPref_e

## Return Value

True if setting the properties of the selected component in the specified configuration is successful, false if not

## Remarks

You can use configurations to save certain display characteristics with each of the assembly components and retrieve that configuration in the future. SOLIDWORKS Design applies the settings that you specify with this method to the active configuration.

You cannot set the selected component to lightweight using this method.

Known reasons for failure of this method include:
- Invalid suppression state specified in Suppression.
- Not pre-selecting the component.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Change Component to Envelope (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Component_to_Envelope_Example_VB.htm)
- [Change Component to Envelope (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Component_to_Envelope_Example_VBNET.htm)
- [Change Component to Envelope (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Component_to_Envelope_Example_CSharp.htm)

## See Also

- `IComponent2.ExcludeFromBOM`
- `IComponent2.Solving`
- `IComponent2.Visible`
- `IComponent2.ReferencedConfiguration`
- `IComponent2.IsEnvelope`
- `IComponent2.SetSuppression2`
