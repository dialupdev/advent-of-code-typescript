default:
	@just --list

run year day:
	@bun ./{{year}}/src/{{day}}.ts

test year day="all":
	@bun test ./{{year}}/src/{{ if day != "all" { (day + ".ts") } else { "*" } }}
