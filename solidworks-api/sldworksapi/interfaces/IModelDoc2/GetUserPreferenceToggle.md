---
type: method
interface: IModelDoc2
member: GetUserPreferenceToggle
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetUserPreferenceToggle

Obsolete. Superseded by IModelDocExtension::GetUserPreferenceToggle.

## Signature

```csharp
System.Boolean GetUserPreferenceToggle(System.Int32 UserPreferenceToggle)
```

## Parameters

- `UserPreferenceToggle` (System.Int32): Value as defined in swUserPreferenceToggle_e

## Return Value

True if the item specified by UserPreferenceToggle is currently toggled on, false if the item is currently toggled off

## Remarks

This method is equivalent to interactively getting document properties in the SOLIDWORKS Design software.

The value returned is true if the item is currently turned on, and false if the item is currently turned off. For example:

```
boolean curState = m_ModelDoc2.GetUserPreferenceToggle( swIgnoreFeatureColors )
```

See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Material Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Material_Properties_Example_VB.htm)
- [Ignore Feature Colors (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Ignore_Feature_Colors_Example_VB.htm)
