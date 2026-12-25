---
type: method
interface: IDrawingDoc
member: ChangeRefConfigurationOfFlatPatternView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.ChangeRefConfigurationOfFlatPatternView

Changes the configuration of the selected flat-pattern view of the specified model.

## Signature

```csharp
System.Boolean ChangeRefConfigurationOfFlatPatternView(System.String ModelName, System.String ConfigName)
```

## Parameters

- `ModelName` (System.String): Name of the model in the flat-pattern view
- `ConfigName` (System.String): Name of the configuration

## Return Value

True if the configuration was successfully changed, false if not

## Remarks

Before calling this method, you must select the flat-pattern view of the model.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IDrawingDoc.CreateFlatPatternViewFromModelView2`
