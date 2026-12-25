---
type: method
interface: IModelDocExtension
member: GetAppearanceSetting
returns: AppearanceSetting
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
---

# IModelDocExtension.GetAppearanceSetting

Gets the appearance setting for this document.

## Signature

```csharp
AppearanceSetting GetAppearanceSetting()
```

## Return Value

IAppearanceSetting

## Remarks

After calling this method:
1. Set the properties in the IAppearanceSetting object.
2. Call IModelDocExtension::GetDisplayStateSetting to obtain an IDisplayStateSetting object.
3. Call IDisplayStateSetting::Names or IDisplayStateSetting::ISetNames to specify the display states.
4. Call IDisplayStateSetting::Entities or IDisplayStateSetting::ISetEntities to specify the components.
5. Call IDisplayStateSetting::Option to specify the scope of the display state setting.
6. Get or set the material properties for the specified display states, components, and scope using IModelDocExtension::DisplayStateSpecMaterialPropertyValues.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
