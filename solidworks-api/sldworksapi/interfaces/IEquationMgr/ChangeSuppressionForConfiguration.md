---
type: method
interface: IEquationMgr
member: ChangeSuppressionForConfiguration
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IEquationMgr.ChangeSuppressionForConfiguration

Changes the suppression state of an equation in the specified configuration.

## Signature

```csharp
System.Int32 ChangeSuppressionForConfiguration(System.Int32 Index, System.String ConfigName, System.Boolean State)
```

## Parameters

- `Index` (System.Int32): 0-based index of the target equation
- `ConfigName` (System.String): Configuration in which to supress the equation is (Nothing or null for the current configuration)
- `State` (System.Boolean): True suppresses the equation, false unsuppresses it

## Return Value

Index of the equation; -1 if error of if the equation is created in SOLIDWORKS 2014 or later

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IEquationMgr.ChangeSuppressionForAllConfigurations`
- `IEquationMgr.GetCount`
- `IEquationMgr.Status`
- `IEquationMgr.Equation`
