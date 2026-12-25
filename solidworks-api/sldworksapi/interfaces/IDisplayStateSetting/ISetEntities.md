---
type: method
interface: IDisplayStateSetting
member: ISetEntities
returns: void
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# IDisplayStateSetting.ISetEntities

Sets the entities for this display state setting.

## Signature

```csharp
void ISetEntities(System.Int32 EntityCount, ref System.Object Entities)
```

## Parameters

- `EntityCount` (System.Int32): Number of entities in the Entities array
- `Entities` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of entities
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

After calling this method:
1. Call IDisplayStateSetting::ISetNames to specify the display states.
2. Call IDisplayStateSetting::Option to specify the display state scope of the setting.
3. Get or set one or more of the following properties for the specified display states, components, and scope:
     - IModelDocExtension::DisplayMode
     - IModelDocExtension::Transparency
     - IModelDocExtension::Visibility
4. Call IModelDocExtension::GetAppearanceSetting to obtain an IAppearanceSetting object.
5. Set the properties in the IAppearanceSetting object.
6. Get or set the material properties for the specified display states, components, and scope:
     - IModelDocExtension::DisplayStateSpecMaterialPropertyValues

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IDisplayStateSetting.Entities`
- `IDisplayStateSetting.IGetEntities`
